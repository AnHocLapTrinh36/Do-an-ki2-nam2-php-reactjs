<?php
header("Access-Control-Allow-Origin: *");//cho phep cac domain deu co the gui request den file nay
header("Access-Control-Allow-Headers:Content-Type");//cho phep gui cac yeu cau dang json
header("Access-Control-Allow-Methods:POST,GET,OPTIONS");
header("Content-Type: application/json");//bao hieu se tra ve dang json
include 'db.php';
//lay du lieu json tu phia frontend
$data=json_decode(file_get_contents("php://input"),true);
$categroy=trim($data['name']??'');

if($categroy==='')
{
    echo json_encode(["success"=>false,"message"=>"ten danh muc  khong duoc de trong"]);
    exit();
}
//them vao brands
$stmt=$conn->prepare("insert into categories (name) values(?)");
$stmt->bind_param("s",$categroy);

if($stmt->execute())
{
    echo json_encode(["success"=>true]);
}
else
{
    echo json_encode(["success"=>false,"message"=>"khong the them danh muc"]);
}
$stmt->close();//dong truy van
$conn->close();//dong ket noi db
?>