<?php
header("Access-Control-Allow-Origin: *");//cho phep moi domain deu co the truy cap den file nay
header("Access-Control-Allow-Headers:Content-Type");//cho phep phia frontend gui dang json
header("Access-Control-Allow-Methods:POST,GET,OPTIONS");
header("Content-Type:application/json");//bao hieu se tra ve dang json
include 'db.php';
$sql="select count(*) as total from article ";
$result=$conn->query($sql);
echo json_encode($result->fetch_assoc());
$conn->close();
