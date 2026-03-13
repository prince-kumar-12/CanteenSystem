<?php

include "db.php";

$name = $_POST['name'];
$price = $_POST['price'];
$time = $_POST['time'];
$nature = $_POST['nature'];
$image = $_POST['image'];

$sql = "INSERT INTO foods(name,price,delivery_time,nature,image)
VALUES('$name','$price','$time','$nature','$image')";

if($conn->query($sql)){
echo "success";
}else{
echo "error";
}

?>