<?php
header("Access-Control-Allow-Origin: *");//cho  phep cac domain co the truy cap den file nay
header("Access-Control-Allow-Methods:POST");
header("Content-Type:application/json");//bao hieu se tra ve dang json
include 'db.php';
if(empty($_GET['userName'])||!isset($_GET['userName']))
{
    echo json_encode([
        "success"=>false,
        "message"=>"thieu du lieu userName"
    ]);
    $conn->close();
    exit();
}
//day du lieu client gui ve 
$userName=$_GET['userName'];
$stmt=$conn->prepare("select * from users where username=?");
$stmt->bind_param("s",$userName);
$stmt->execute();
$result=$stmt->get_result();
echo json_encode(
    $result->fetch_assoc()
);
$stmt->close();
$conn->close();
?>

