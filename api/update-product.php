<?php
header("Access-Control-Allow-Origin: *");//cho phep cac domain khac gui request den file nay 
header("Access-Control-Allow-Headers: Content-Type");//cho phep cac trang khac gui cac header dac biet
header("Access-Control-Allow-Methods:OPTIONS, PUT");
header("Content-Type:application/json");//bao hieu la se tra ve dang json
include 'db.php';
//lay du lieu tu body co yeu cau
$data=json_decode(file_get_contents("php://input"),true);
if(isset($data['id'])&&isset($data['name'])&&isset($data['price_by'])&&isset($data['brand'])&&isset($data['thumbail'])&&isset($data['brand_id'])){
    $id=intval($data['id']);
    $name=$data['name'];
    $brand=$data['brand'];
    $price=intval($data['price_by']);
    $imageUrl=$data['thumbail'];
    $brand_id=intval($data['brand_id']);
    $stmt=$conn->prepare("update products set name=?,brand=?,price=?,imageUrl=?,brand_id=? where id=?");
    $stmt->bind_param("ssisii",$name,$brand,$price,$imageUrl,$brand_id,$id);
    if($stmt->execute())
    {
        echo json_encode([
            "success"=>true,
            "message"=>"cap nhat san product thanh cong"
        ]);
    }
    else
    {
        echo json_encode([
            "success"=>false,
            "message"=>"cap nhat product that bai".$stmt->error,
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