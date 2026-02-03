<?php
$host ="localhost";
$user="root";//xamp mac dinh la root
$password="";//xamp mac dinh khong co mat khau
$dbname="shop_db";//ten database ta dat trong phpadmin

$conn= new mysqli($host,$user,$password,$dbname);
//kiem tra ket noi 
if($conn->connect_error)
{
    die("ket noi that bai: ".$conn->connect_error);
}
// else
// {
//     echo"ket noi thanh cong";
// }
?>