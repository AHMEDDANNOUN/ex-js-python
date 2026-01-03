
phrase = input("Entrez une phrase : ")

phrase = phrase.lower()

voyelles = "aeiouy"

nb_voyelles = 0
nb_consonnes = 0

for ch in phrase:
    if ch.isalpha():  
        if ch in voyelles:
            nb_voyelles += 1
        else:
            nb_consonnes += 1

print("Nombre de voyelles :", nb_voyelles)
print("Nombre de consonnes :", nb_consonnes)