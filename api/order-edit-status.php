<?php
header("Access-Control-Allow-Origin: *");//cho cac domain khac truy cap vao file nay 
header("Access-Control-Allow-Headers:Content-Type");//cho phep gui cac yeu ca duoi dang json
header("Access-Control-Allow-Methods:POST,OPTIONS");
header("Content-Type: application/json");//bao hieu se gui du lieu ve dang json
include 'db.php';
//lay du lieu tu body 
$data=json_decode(file_get_contents("php://input"),true);
if(isset($data['id'])&&isset($data['status']))
{
    $id=intval($data['id']);
    $status=$data['status'];
    $stmt=$conn->prepare("update orders set status=? where id= ?");
    $stmt->bind_param("si",$status,$id);
    if($stmt->execute())
    {
        echo json_encode([
            "success"=>true,
            "message"=>" cap nhat thanh cong"
        ]);
    }
    else
    {
        echo json_encode([
            "success"=>false, 
            "message"=>"cap nhat that bai".$stmt->error
        ]);
    }
    $stmt->close();
}
    else{
        echo json_encode([
            "success"=>false,
            "message"=>"thieu du lieu can thiet de cap nhat"
        ]);
    }
$conn->close();
?>