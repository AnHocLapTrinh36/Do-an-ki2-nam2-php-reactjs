<?php
header("Access-Control-Allow-Origin: *");//cho phep cac domain khac truy cap vao file nay
header("Access-Control-Allow-Headers: Content-Type");//cho phep frontend gui yeu cau duoi dang json
header("Access-Control-Allow-Methods:POST,GET,OPTIONS");
header("Content-Type: application/json");//bao hieu la se tra ve o dang json
include 'db.php';
if(isset($_GET['keyword'])){
    $keyword=$_GET['keyword'];
    $keyword='%'.$keyword.'%';
    $stmt=$conn->prepare("select * from products where name like ?");
    $stmt->bind_param("s",$keyword);
    $stmt->execute();
    $result=$stmt->get_result();
    $products;
    if($result->num_rows>0)
    {
        while($product=$result->fetch_assoc())
        {
            $products[]=$product;
        }
        echo json_encode($products);
    }
    else
    {
        echo json_encode(['error'=>"khong tim thay san pham"]);
    }
    $stmt->close();
}else
{
    echo json_encode([
        "success"=>false
    ]);
}
$conn->close();