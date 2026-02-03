<?php
header("Access-Control-Allow-Origin: *");//cho phep cac domain truy cap vao file nay
header("Access-Control-Allow-Headers:Content-Type");//cho phep phia frontend gui dui lieu dang json
header("Access-Control-Allow-Methods:OPTIONS");
header("Content-Type:application/json");//bao hieu la se tra ve dang json
include 'db.php';
if(isset($_GET['id'])){
    $id=intval($_GET['id']);
    $stmt=$conn->prepare("select * from categories where id = ?");
    $stmt->bind_param("i",$id);
    $stmt->execute();
    $result=$stmt->get_result();
    if($result->num_rows>0)
    {
        $brand=$result->fetch_assoc();
        echo json_encode($brand);
    }
    else
    {
        echo json_encode(["error"=>"khong tim thay danh muc "]);
    }
    $stmt->close();
    exit();
}
$sql="select * from categories";
$result=$conn->query($sql);
$categories=[];
while($category=$result->fetch_assoc())
{
    $categories[]=$category;
}
echo json_encode($categories);
$conn->close();
?>