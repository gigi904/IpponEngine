package judo;
public class Esordiente extends Atleta {
   public Esordiente(String nome, int peso) { super(nome, peso); }
   @Override public String getCategoria()  { return "Esordiente"; }
   @Override public String getFasciaEta()  { return "11-14 anni"; }
}
