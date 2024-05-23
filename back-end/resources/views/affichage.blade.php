<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport"
          content="width=device-width, user-scalable=no, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Document</title>
</head>
<body>
@foreach($biens as $bien)
    <div>
        <h1>{{$bien->id}}</h1>
        <h1>{{$bien->type->nom}}</h1>
        <h2>{{ $bien->titre }}</h2>
        <p>{{ $bien->description }}</p>
        <p>Ville: {{ $bien->ville }}</p>
        <p>Adresse: {{ $bien->adresse }}</p>
        <p>Superficie: {{ $bien->superficie }} m²</p>
        <p>Prix: {{ $bien->prix }} €</p>
        <p>Statut: {{ $bien->statut ? 'Disponible' : 'Non disponible' }}</p>

        <!-- Afficher les propriétés spécifiques en fonction du type de bien -->
        @switch($bien->type->nom)
            @case('Maison')
                @if(isset($bien->maison))

                    <p>Nombre de chambres: {{ $bien->maison->nbrchambres }}</p>
                    <p>Nombre de salles de bain: {{ $bien->maison->nbrsallesbain }}</p>

                @endif


                @break
            @case('Appartement')
                @if(isset($bien->appartement))

                    <p>Étage: {{ $bien->appartement->etage }}</p>
                    <p>Nombre de chambres: {{ $bien->appartement->nbrchambres }}</p>
                @endif
                @break
            @case('Studio')
                @if(isset($bien->studio))
                    <p>Étage: {{ $bien->studio->etage }}</p>
                @endif

                @break

            @default
                <!-- Autres types de biens -->
 @endswitch
    </div>
@endforeach

</body>
</html>
