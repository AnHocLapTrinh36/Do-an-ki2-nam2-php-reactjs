<?php
header("Access-Control-Allow-Origin: *");//cho phep moi domain deu co the gui request den file nay 
header("Access-Control-Allow-Headers:Content-Type");//cho phep gui cac yeu cau dang json
header("Access-Control-Allow-Methods:POST,GET,OPTIONS");
header("Content-Type: application/json");//bao hieu se tra ve dang json
include 'db.php';
if(isset($_GET['id'])){
    $id=intval($_GET['id']);
    $stmt=$conn->prepare("select * from article_topic where id = ?");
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
        echo json_encode(["error"=>"khong tim thay chu de bai viet nao"]);
    }
    $stmt->close();
}
else{
$sql="select * from article_topic";
$result=$conn->query($sql);
$Brands=[];
while($row=$result->fetch_assoc())
{
    $Brands[]=$row;
}
echo json_encode($Brands);
}
$conn->close();
