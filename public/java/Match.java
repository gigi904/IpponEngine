package judo;

import java.util.Random;

public class Match {
    private Atleta a1;
    private Atleta a2;
    private String vincitore;

    public Match(Atleta a1, Atleta a2) {
        this.a1 = a1;
        this.a2 = a2;
    }

    public void simula() {
        System.out.println("Combattimento tra " + a1.getNome() + " e " + a2.getNome());
        Random r = new Random();
        
        // Regole IJF semplificate per simulazione
        // 1: Ippon, 2: Waza-ari, 3: Shido
        int punteggio1 = r.nextInt(10);
        int punteggio2 = r.nextInt(10);

        if (punteggio1 > punteggio2) {
            vincitore = a1.getNome();
            System.out.println("Vincitore: " + vincitore + " per IPPON!");
        } else {
            vincitore = a2.getNome();
            System.out.println("Vincitore: " + vincitore + " per IPPON!");
        }
    }

    public String getVincitore() {
        return vincitore;
    }
}
