<?php 
header("Access-Control-Allow-Origin: *");//cho phep cac domain deu co the gui request den file nay
header("Access-Control-Allow-Headers:Content-Type");//cho phep gui cac yeu cau dang json
header("Access-Control-Allow-Methods:POST,GET,OPTIONS");
header("Content-Type: application/json");//bao hieu se tra ve dang json
include 'db.php';
//lay du lieu json tu phia frontend
$data=json_decode(file_get_contents("php://input"),true);
$brand_id=intval($data['brand_id']);
$name=$data['name'];
$price_by=intval($data['price_by']);
$stmt=$conn->prepare("insert into shopping (name,brand_id,price) values(?,?,?)");
$stmt->bind_param("sii",$name,$brand_id,$price_by);
if($stmt->execute())
{
    echo json_encode(["success"=>true]);
}
else
{
    echo json_encode(["success"=>false,"message"=>"khong the dat hang","error"=>$stmt->error]);
}
$stmt->close();//dong truy van
$conn->close();//dong ket noi db
?>