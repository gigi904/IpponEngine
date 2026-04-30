package judo;
public class Junior extends Atleta {
   public Junior(String nome, int peso) { super(nome, peso); }
   @Override public String getCategoria() { return "Junior"; }
   @Override public String getFasciaEta() { return "18-20 anni"; }
}
