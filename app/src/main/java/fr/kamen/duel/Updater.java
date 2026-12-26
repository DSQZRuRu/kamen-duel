package fr.kamen.duel;

import android.app.PendingIntent;
import android.content.Intent;
import android.content.pm.PackageInstaller;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** Cherche, telecharge, verifie puis installe la derniere version publiee sur GitHub. */
class Updater {
    private static final String BASE = "https://github.com/DSQZRuRu/kamen-duel/releases/latest/download/";
    private final MainActivity app;
    private final ExecutorService bg = Executors.newSingleThreadExecutor();
    private volatile JSONObject latest;
    private volatile boolean waitingPermission;

    Updater(MainActivity app) {
        this.app = app;
    }

    private void state(String st, int p, String msg) {
        try {
            JSONObject o = new JSONObject().put("st", st).put("p", p).put("msg", msg);
            if (latest != null) o.put("v", latest.optString("versionName"));
            app.send("upd", o);
        } catch (Exception ignored) {
        }
    }

    private static HttpURLConnection open(String file) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(BASE + file).openConnection();
        c.setConnectTimeout(10000);
        c.setReadTimeout(20000);
        c.setUseCaches(false);
        if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode());
        return c;
    }

    void check() {
        bg.execute(() -> {
            try (InputStream in = open("version.json").getInputStream()) {
                ByteArrayOutputStream out = new ByteArrayOutputStream();
                byte[] b = new byte[4096];
                for (int n; (n = in.read(b)) > 0; ) out.write(b, 0, n);
                latest = new JSONObject(out.toString("UTF-8"));
                state(latest.getInt("versionCode") > BuildConfig.VERSION_CODE ? "new" : "ok", 0, "");
            } catch (Exception e) {
                state("idle", 0, "");
            }
        });
    }

    void start() {
        if (!app.getPackageManager().canRequestPackageInstalls()) {
            // Premiere fois : Android demande d'autoriser l'app a installer ses mises a jour.
            waitingPermission = true;
            app.runOnUiThread(() -> app.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                    Uri.parse("package:" + app.getPackageName()))));
            return;
        }
        bg.execute(this::download);
    }

    void onResume() {
        if (!waitingPermission) return;
        waitingPermission = false;
        if (app.getPackageManager().canRequestPackageInstalls()) bg.execute(this::download);
        else state("err", 0, "Autorisation refusée. Réessayer");
    }

    private void download() {
        File apk = new File(app.getCacheDir(), "update.apk");
        try {
            JSONObject info = latest;
            if (info == null) throw new IOException("version inconnue");
            HttpURLConnection c = open("kamen-duel.apk");
            long total = c.getContentLengthLong(), done = 0;
            MessageDigest sha = MessageDigest.getInstance("SHA-256");
            int shown = -1;
            try (InputStream in = c.getInputStream(); OutputStream out = new FileOutputStream(apk)) {
                byte[] b = new byte[65536];
                for (int n; (n = in.read(b)) > 0; ) {
                    out.write(b, 0, n);
                    sha.update(b, 0, n);
                    done += n;
                    int p = total > 0 ? (int) Math.min(99, done * 100 / total) : 0;
                    if (p != shown) state("dl", shown = p, "");
                }
            }
            StringBuilder hex = new StringBuilder();
            for (byte x : sha.digest()) hex.append(String.format("%02x", x));
            if (!hex.toString().equalsIgnoreCase(info.getString("sha256"))) throw new IOException("fichier incomplet");
            state("dl", 100, "");
            install(apk);
        } catch (Exception e) {
            state("err", 0, "Téléchargement raté. Réessayer");
        }
    }

    private void install(File apk) throws IOException {
        PackageInstaller pi = app.getPackageManager().getPackageInstaller();
        PackageInstaller.SessionParams sp = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
        sp.setAppPackageName(app.getPackageName());
        if (Build.VERSION.SDK_INT >= 31) sp.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED);
        int id = pi.createSession(sp);
        try (PackageInstaller.Session s = pi.openSession(id)) {
            try (InputStream in = new FileInputStream(apk); OutputStream out = s.openWrite("kamen", 0, apk.length())) {
                byte[] b = new byte[65536];
                for (int n; (n = in.read(b)) > 0; ) out.write(b, 0, n);
                s.fsync(out);
            }
            int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
            Intent i = new Intent(app, InstallReceiver.class).setPackage(app.getPackageName());
            s.commit(PendingIntent.getBroadcast(app, id, i, flags).getIntentSender());
        }
    }
}
