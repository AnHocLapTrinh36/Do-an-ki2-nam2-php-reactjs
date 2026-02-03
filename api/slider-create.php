<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods:POST");
header("Content-Type: application/json");
include 'db.php';

if(
   !isset($_FILES['thumbnail'])
){
    echo json_encode([
        "success"=>false,
        "message"=>"thieu du lieu dau vao"
    ]);
    exit();
}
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
$stmt=$conn->prepare("insert into slider (imageUrl)values(?)");
$stmt->bind_param("s",$imageUrl);
if($stmt->execute()){
    echo json_encode([
        "success"=>true,
        "message"=>"them  thanh cong"
    ]);
}else{
    echo json_encode([
        "success"=>false,
        "message"=>"them that bai: ".$stmt->error
    ]);
}
$stmt->close();
$conn->close();
?>