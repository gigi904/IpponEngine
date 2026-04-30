import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Atleta> atleti = new ArrayList<Atleta>();

        System.out.println("Quanti atleti vuoi inserire?");
        int n = sc.nextInt();
        sc.nextLine();

        for (int i = 0; i < n; i++) {
            System.out.println("--- Atleta " + (i + 1) + " ---");
            System.out.println("Nome:");
            String nome = sc.nextLine();
            System.out.println("Peso (kg):");
            int peso = sc.nextInt();
            sc.nextLine();
            System.out.println("Categoria (1=Esordiente, 2=Cadetto, 3=Junior, 4=Senior):");
            int cat = sc.nextInt();
            sc.nextLine();

            switch (cat) {
                case 1 -> atleti.add(new Esordiente(nome, peso));
                case 2 -> atleti.add(new Cadetto(nome, peso));
                case 3 -> atleti.add(new Junior(nome, peso));
                case 4 -> atleti.add(new Senior(nome, peso));
                default -> {
                    System.out.println("Categoria non valida, impostato come Senior.");
                    atleti.add(new Senior(nome, peso));
                }
            }
        }

        System.out.println("--- ATLETI REGISTRATI ---");
        for (Atleta a : atleti) {
            System.out.println(a);
        }

        sc.close();
    }
}
