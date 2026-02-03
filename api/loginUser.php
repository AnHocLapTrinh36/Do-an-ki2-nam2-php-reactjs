<?php
header("Access-Control-Allow-Origin: *");//cho phep cac domain khac truy cap vao file nay
header("Access-Control-Allow-Headers:Content-Type");//cho phep phai frontend gui du lieu dang json
header("Access-Control-Allow-Methods:POST,OPTIONS");
header("Content-Type:application/json");//bao hieu se tra ve dang json
include 'db.php';
$data=json_decode(file_get_contents("php://input"),true);
$username=$data["username"];
$password=$data["password"];
if(!$username||!$password){
    echo json_encode([
        "success"=>false,
        "message"=>"tai khoan va mat khau khong duoc de trong",
    ]);
    exit();
}
$stmt=$conn->prepare("select username, PASSWORD from  users where username=?");
$stmt->bind_param("s",$username);
$stmt->execute();
$result=$stmt->get_result();
if($result->num_rows<1)
{
    echo json_encode([
        "success"=>false,
        "message"=>"ten dang nhap khong dung "
    ]);
    exit();
}
else
{
    while($row=$result->fetch_assoc())
    {
        if($row['PASSWORD']==$password)
        {
            echo json_encode([
                "success"=>true,
                "message"=>"ok"
            ]);
            $conn->close();
            $stmt->close();
            exit();
        }
    }
}
//khong dung mat khau
echo json_encode([
    "success"=>false,
    "message"=>"mat khau khong dung "
]);
$conn->close();
$stmt->close();
