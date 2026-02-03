<?php
header("Access-Control-Allow-Origin: *");//cho phep cac domain truy cap vao file nay
header("Access-Control-Allow-Headers:Content-Type");//cho phep phia frontend gui dang json
header("Access-Control-Allow-Methods:POST,GET,OPTIONS");
header("Content-Type: application/json");//bao hieu se tra ve dang json
include 'db.php';
$sql="select * from shopping ";
$result=$conn->query($sql);
$shopping=[];
while($row=$result->fetch_assoc()){
    $shopping[]=$row;
}
echo json_encode($shopping);
$conn->close();

