N = int(input("Entrez un entier positif : "))

somme = 0
i = 1

while i <= N:
    somme += i
    i += 1

print("La somme de 1 à", N, "est :", somme)