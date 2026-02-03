<?php
header("Access-Control-Allow-Origin: *");//cho phep moi domain deu co the gui request den file nay
header("Access-Control-Allow-Headers:Content-Type");//cho phep gui cac yeu cau dan json
header("Access-Control-Allow-Methods:POST,GET,OPTIONS");
header("Content-Type:application/json");//bao hieu se tra ve dang json
include 'db.php';
$sql="select * from customers";
$result=$conn->query($sql);
$Customers=[];
while($row=$result->fetch_assoc())
{
    $Customers[]=$row;
}
echo json_encode($Customers);