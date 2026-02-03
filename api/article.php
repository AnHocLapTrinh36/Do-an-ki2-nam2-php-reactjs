<?php
header("Access-Control-Allow-Origin:*");//cho phep cac domain khac truy cap vao file nay
header("Access-Control-Allow-Headers: Content-Type");//cho phep gui cac heade dac biet
header("Access-Control-Allow-Methods:POST");
header("Content-Type:application/json");//thong bao gui dang json
include 'db.php';
//lay du lieu json tu phia frontend
$data=json_decode(file_get_contents("php://input"),true);
$title=trim($data['title']);
$content=trim($data['content']);
if(empty($title)||empty($content))
{
    echo json_encode(["success"=>false,"message"=>"du lieu khong duoc de trong"]);
    $conn->close();
    exit();
}
$stmt=$conn->prepare("insert into article (title,content)values(?,?)");
$stmt->bind_param("ss",$title,$content);
if($stmt->execute())
{
    echo json_encode(["success"=>true]);
}
else
{
    echo json_encode(["success"=>false,"message"=>"khong the them bai viet"]);
}
$stmt->close();
$conn->close();
?>