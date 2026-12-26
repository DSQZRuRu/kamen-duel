package fr.kamen.duel;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInstaller;

import org.json.JSONObject;

/** Recoit le resultat de l'installation et affiche la confirmation d'Android si besoin. */
public class InstallReceiver extends BroadcastReceiver {
    @SuppressWarnings("deprecation")
    @Override
    public void onReceive(Context ctx, Intent intent) {
        int st = intent.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
        MainActivity a = MainActivity.current;
        if (st == PackageInstaller.STATUS_PENDING_USER_ACTION) {
            Intent ask = intent.getParcelableExtra(Intent.EXTRA_INTENT);
            if (ask != null) (a != null ? a : ctx).startActivity(a != null ? ask : ask.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
        } else if (st != PackageInstaller.STATUS_SUCCESS && a != null) {
            try {
                a.send("upd", new JSONObject().put("st", "err").put("msg",
                        st == PackageInstaller.STATUS_FAILURE_ABORTED ? "Annulé. Réessayer" : "Installation ratée. Réessayer"));
            } catch (Exception ignored) {
            }
        }
    }
}
