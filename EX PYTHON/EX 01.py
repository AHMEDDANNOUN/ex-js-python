
a = float(input("Entrez le premier nombre : "))
b = float(input("Entrez le deuxième nombre : "))

op = input("Entrez une opération (+, -, *, /) : ")

if op == "+":
    result = a + b
elif op == "-":
    result = a - b
elif op == "*":
    result = a * b
elif op == "/":
    if b != 0:  
        result = a / b
    else:
        result = "Erreur : division par zéro"
else:
    result = "Opération inconnue"

print("Résultat :", result)