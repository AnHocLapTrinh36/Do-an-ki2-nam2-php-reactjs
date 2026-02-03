<?php
header("Access-Control-Allow-Origin: *");//cho phep cac domain truy cap vao file nay 
header("Access-Control-Allow-Headers:Content-Type");//cho phep phia frontend gui dang json
header("Access-Control-Allow-Method:POST,OPTIONS");
header("Content-Type:application/json");//bao hieu se tra ve dang json
include 'db.php';
$sql="select * from contact";
$result=$conn->query($sql);
$contact=$result->fetch_assoc();
echo json_encode($contact);
$conn->close();
?>