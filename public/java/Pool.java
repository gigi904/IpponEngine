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
   public void stampaTabellaPool() {
       System.out.println("\n  POOL: " + nome);
       System.out.println("  ┌──────────────────────────────────────┐");
       for (int i = 0; i < atleti.length; i++)
           System.out.printf("  │ %d. %-22s (%s)  │%n",
               i + 1, atleti[i].getNome(), atleti[i].getFasciaPeso());
       System.out.println("  └──────────────────────────────────────┘");
   }
}
