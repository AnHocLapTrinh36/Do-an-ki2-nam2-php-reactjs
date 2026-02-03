<?php
header("Access-Control-Allow-Origin: *");//cho phep cac domain deu co the gui request den file nay
header("Access-Control-Allow-Headers:Content-Type");//cho phep gui cac yeu cau dang json
header("Access-Control-Allow-Methods:POST,GET,OPTIONS");
header("Content-Type: application/json");//bao hieu se tra ve dang json
include 'db.php';
//lay du lieu json tu phia frontend
$data=json_decode(file_get_contents("php://input"),true);
$brandName=trim($data['name']??'');

if($brandName==='')
{
    echo json_encode(["success"=>false,"message"=>"ten chu de bai viet khong duoc de trong"]);
    exit();
}
//them vao brands
$stmt=$conn->prepare("insert into article_topic (topic) values(?)");
$stmt->bind_param("s",$brandName);

if($stmt->execute())
{
    echo json_encode(["success"=>true]);
}
else
{
    echo json_encode(["success"=>false,"message"=>"khong the them thuong hieu"]);
}
$stmt->close();//dong truy van
$conn->close();//dong ket noi db
?>