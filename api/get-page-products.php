<?php
header("Access-Control-Allow-Origin: *");//cho phep moi domain deu co the gui request den file php nay
header("Access-Control-Allow-Headers: Content-Type");//cho phep gui yeu cau dang json
header("Access-Control-Allow-Methods:POST,GET,OPTIONS");
header("Content-Type:application/json");//bao hieu la se tra ve dang json
include 'db.php';
    $sql=("select count(*)as total from products ");
    $result=$conn->query($sql);
    echo json_encode($result->fetch_assoc());
    $conn->close();
