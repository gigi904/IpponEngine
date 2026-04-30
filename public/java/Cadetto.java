package judo;
public class Cadetto extends Atleta {
   public Cadetto(String nome, int peso) { super(nome, peso); }
   @Override public String getCategoria() { return "Cadetto"; }
   @Override public String getFasciaEta() { return "15-17 anni"; }
}
