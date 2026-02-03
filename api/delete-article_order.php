<?php
header("Access-Control-Allow-Origin: *");//cho phep cac domain gui request den file nay 
header("Access-Control-Allow-Headers:Content-Type");//cho phep phia frontend gui cac header dac biet
header("Access-Control-Allow-Methods:DELETE, OPTIONS, POST, GET ");
header("Content-Type:application/json");//bao hieu se tra ve dang json
include 'db.php';
//doc du lieu tu phia client
$data=json_decode(file_get_contents("php://input"),true);
$id=$data['id']??null;

if(!$id)
{
    echo json_encode([
        "success"=>false,
        "message"=>"id khong hop le"
    ]);
    exit();
}

//chuan bi cau truy van
$stmt=$conn->prepare("delete from article_topic where id=?");
$stmt->bind_param("i",$id);

if($stmt->execute()){
    echo json_encode([
        "success"=>true,
        "message"=>"xoa chu de bai viet thanh cong"
    ]);
}
else
{
    echo json_encode([
        "success"=>false,
        "message"=>"xoa chu de bai viet that bai"
    ]);
}
$stmt->close();
$conn->close();
?>