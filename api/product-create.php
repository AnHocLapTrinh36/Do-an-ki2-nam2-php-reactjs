<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods:POST");
header("Content-Type: application/json");
include 'db.php';

if(empty($_POST['name'])||
   empty($_POST['price_by'])||
   empty($_POST['brand_id'])||
   empty($_POST['brand'])||
   !isset($_FILES['thumbnail'])
){
    echo json_encode([
        "success"=>false,
        "message"=>"thieu du lieu dau vao"
    ]);
    exit();
}

//lay du lieu client gui ve
$name=$_POST['name'];
$brand=$_POST['brand'];
$brand_id=$_POST['brand_id'];
$price_by=$_POST['price_by'];

//xu ly thumbnail
$thumbnail=$_FILES['thumbnail'];
$targetDir="uploads/";
$filename=time()."_".basename($thumbnail["name"]);
$targetFile=$targetDir.$filename;

if(!move_uploaded_file($thumbnail["tmp_name"],$targetFile))
{
    echo json_encode([
        "success"=>false,
        "message"=>"tai anh len that bai"
    ]);
    exit();
}
$imageUrl=$filename;
//luu thong tin vao database
$stmt=$conn->prepare("insert into products (name,brand,price,imageUrl,brand_id)values(?,?,?,?,?)");
$stmt->bind_param("ssisi",$name,$brand,$price_by,$imageUrl,$brand_id);
if($stmt->execute()){
    echo json_encode([
        "success"=>true,
        "message"=>"them san pham thanh cong"
    ]);
}else{
    echo json_encode([
        "success"=>false,
        "message"=>"them san pham that bai: ".$stmt->error
    ]);
}
$stmt->close();
$conn->close();
?>