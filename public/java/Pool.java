package judo;
public class Pool {
   private String   nome;
   private Atleta[] atleti;
   private int[]    vittorie;
   public Pool(String nome, Atleta[] atleti) {
       this.nome     = nome;
       this.atleti   = atleti;
       this.vittorie = new int[atleti.length];
   }
   public void eseguiGirone() {
       System.out.println("\n  ═══ INIZIO GIRONE: " + nome + " ═══");
       for (int i = 0; i < atleti.length; i++) {
           for (int j = i + 1; j < atleti.length; j++) {
               Match m = new Match(atleti[i], atleti[j]);
               m.simula();
               String v = m.getVincitore();
               if (v != null) {
                   if (v.equals(atleti[i].getNome())) vittorie[i]++;
                   else                                vittorie[j]++;
               }
           }
       }
       stampaClassifica();
   }
   private void stampaClassifica() {
       System.out.println("\n  --- CLASSIFICA ---");
       for (int i = 0; i < atleti.length; i++) {
           System.out.println(atleti[i].getNome() + ": " + vittorie[i] + " vittorie");
       }
   }
}
