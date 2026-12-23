<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h1>votre compte</h1>
    <form method="post" action="index.html">
    nom:<input type="text" name="nom" class="cmp"><br>
    prenom:<input type="text" name="prenom" class="cmp"><br>
    age:<input type="number" name="age" class="cmp"><br>
    email:<input type="text" name="email" class="cmp"><br>
    <input type="submit" value="envoyer">
    </form>
    <?php
        $host="localhost";
        $user="root";
        $mdp="";
        $database="gshop";
        $cnx=new PDO("mysql:host=$host;dbname=$database",$user,$mdp);
        $age=$_POST["age"];
        $nom=$_POST["nom"];
        $prenom=$_POST["prenom"];
        $email=$_POST["email"];
        $cnx->query("insert into clients(nom,prenom,age,email) values ('$nom','$prenom',$age,$email)");
        header(location:"index.html");
    ?>
</body>
</html>