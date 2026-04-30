public abstract class Atleta implements Combattente {
    protected String nome;
    protected int peso;

    public Atleta(String nome, int peso) {
       this.nome = nome;
       this.peso = peso;
    }

    public String getNome() { return nome; }
    public int getPeso()    { return peso; }

    public String getFasciaPeso() {
        if (peso <= 50)  return "-50 kg";
        if (peso <= 55)  return "-55 kg";
        if (peso <= 60)  return "-60 kg";
        if (peso <= 66)  return "-66 kg";
        if (peso <= 73)  return "-73 kg";
        if (peso <= 81)  return "-81 kg";
        if (peso <= 90)  return "-90 kg";
        if (peso <= 100) return "-100 kg";
        return "+100 kg";
    }

    public String toString() {
        return nome + " | " + getCategoria() + " | " + getFasciaEta() + " | " + getFasciaPeso();
    }
}
