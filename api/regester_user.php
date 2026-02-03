<?php
header("Access-Control-Allow-Origin: *");//cho cac moi domain co the truy cap den file nay
header("Access-Control-Allow-Headers:Content-Type");//cho phep phia frontend gui du lieu dang json
header("Access-Control-Allow-Methods:POST,OPTIONS");
header("Content-Type:application/json");//bao hieu se tra ve dang json
include 'db.php';
if(!isset($_POST['userName'])||
    !isset($_POST['password'])||
    !isset($_POST['email'])||
    !isset($_POST['fullName'])||
    !isset($_POST['password_two'])||
    empty($_POST['userName'])||
    empty($_POST['password'])||
    empty($_POST['email'])||
    empty($_POST['fullName'])||
    empty($_POST['password_two']))
    {
        echo json_encode(
            [
                "success"=>false,
                "message"=>"thieu du lieu dau vao "
            ]
            );
            exit();
    }
    //lay du lieu tu client gui ve
    $userName=$_POST['userName'];
    $password=trim($_POST['password']);
    $password_two=trim($_POST['password_two']);
    $email=$_POST['email'];
    $fullName=$_POST['fullName'];
    $stmt=$conn->prepare("select * from users where username = ?");
    $stmt->bind_param("s",$userName);
    $stmt->execute();
    $result=$stmt->get_result();
    if($result->num_rows>0)
    {
        echo json_encode(
            [
                "success"=>false,
                "message"=>"ten tai khoan da ton tai "
            ]
            );
            exit();
    }
    if($password!=$password_two)
    {
        echo json_encode(
            [
                "success"=>false,
                "message"=>"mat khau khong khop"
            ]
            );
            exit();
    }
    $stmt=$conn->prepare("insert into users (username,PASSWORD,email,full_name)values(?,?,?,?)");
    $stmt->bind_param("ssss",$userName,$password,$email,$fullName);
    $stmt->execute();
    if($stmt->affected_rows>0)
    {
        echo json_encode(
            [
                "success"=>true,
                "message"=>"thanh cong"
            ]
            );
    }
    $stmt->close();
    $conn->close();