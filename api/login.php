<?php
header("Access-Control-Allow-Origin:*");//cho phep cac domain khac truy cap vao trang web nay
header("Access-Control-allow-Headers:Content-Type");//cho phep gui cacs headers dac biet
header("Access-Control-Allow-Methods:DELETE,OPTIONS,POST,GET");
header("Content-Type:application/json");//bao hieu se tra ve dang json
include 'db.php';
//doc du lieu tu client
$data=json_decode(file_get_contents("php://input"),true);
$username=$data['username'];
$password=$data['password'];
if(!$username||!$password)
{
    echo json_encode(
        [
            "success"=>false,
            "message"=>" tai khoan va mat khau khong duoc  de trong"
        ]
        );
        exit();
}
    $stmt=$conn->prepare("select userName, password from login where userName= ?");
    $stmt->bind_param("s",$username);
    $stmt->execute();
    $result=$stmt->get_result();
    if($result->num_rows<1)
    {
        echo json_encode(
            [
                "success"=>false,
                "message"=>" ten dan nhap khong dung"
            ]
            );
            exit();
    }
    else
    {
        while($row=$result->fetch_assoc())
        {
            
            if($row['password']==$password)
            {
                echo json_encode(
                    [
                        "success"=>true,
                        "message"=>"ok "
                    ]
                    );
                    $conn->close();
                    $stmt->close();
                    exit();
                
            }
         }  
    }
    //khong dung mat khau
    echo json_encode(
        [
            "success"=>false,
            "message"=>"mat khau khong dung "
        ]
        );
        $conn->close();
        $stmt->close();
        exit();