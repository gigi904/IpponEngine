package judo;
public class Senior extends Atleta {
    public Senior(String nome, int peso) { super(nome, peso); }
    @Override public String getCategoria() { return "Senior"; }
    @Override public String getFasciaEta() { return "21+ anni"; }
}
