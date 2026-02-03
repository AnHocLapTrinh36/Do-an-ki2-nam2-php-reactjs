<?php
header("Access-Control-Allow-Origin: *"); //cho phep moi domain deu co the gui request den file php nay
header("Access-Control-Allow-Headers: Content-Type"); //cho phep gui yeu cau dang json
header("Access-Control-Allow-Methods:POST, GET,OPTIONS");
header("Content-Type: application/json"); // bao hieu la se tra ve dang json
include 'db.php';
// tim kiem theo thuong hieu
if(isset($_GET['category']))
{
    $keyword="%".$_GET["category"]."%";
    $stmt=$conn->prepare("select * from products where name like ?");
    $stmt->bind_param("s",$keyword);
    $stmt->execute();
    $result=$stmt->get_result();
    $products=[];
    while($product=$result->fetch_assoc())
    {
        $products[]=$product;
    }
    echo json_encode($products);
    $stmt->close();
    $conn->close();
    return ;
}
if(isset($_GET['brand']))
{
    $keyword="%".$_GET['brand']."%";
    $stmt=$conn->prepare("select *from products where brand like ?");
    $stmt->bind_param("s",$keyword);
    $stmt->execute();
    $result=$stmt->get_result();
    $products=[];
    while($product=$result->fetch_assoc())
    {
        $products[]=$product;
    }
    echo json_encode($products);
    $stmt->close();
    $conn->close();
    return ;
}
// tim kiem theo danh muc

if(isset($_GET['aoNu']))
{
    $keyword="áo nữ";
    $keyword="%".$keyword."%";
    $stmt=$conn->prepare("select * from products where name like ? ");
    $stmt->bind_param("s",$keyword);
    $stmt->execute();
    $result=$stmt->get_result();
    $products=[];
    while($product=$result->fetch_assoc())
    {
        $products[]=$product;
    }
    echo json_encode($products);
    $stmt->close();
    $conn->close();
    return ;
}
if(isset($_GET['vay']))
{
    $keyword="váy";
    $keyword="%".$keyword."%";
    $stmt=$conn->prepare("select * from products where name like ? ");
    $stmt->bind_param("s",$keyword);
    $stmt->execute();
    $result=$stmt->get_result();
    $products=[];
    while($product=$result->fetch_assoc())
    {
        $products[]=$product;
    }
    echo json_encode($products);
    $stmt->close(); $conn->close();
    return ;
}
if(isset($_GET['aoNam']))
{
    $keyword="áo nam";
    $keyword="%".$keyword."%";
    $stmt=$conn->prepare("select * from products where name like ? ");
    $stmt->bind_param("s",$keyword);
    $stmt->execute();
    $result=$stmt->get_result();
    $products=[];
    while($product=$result->fetch_assoc())
    {
        $products[]=$product;
    }
    echo json_encode($products);
    $stmt->close(); $conn->close(); return ;
}
if(isset($_GET['soMi']))
{
    $keyword="sơ mi";
    $keyword="%".$keyword."%";
    $stmt=$conn->prepare("select * from products where name like ? ");
    $stmt->bind_param("s",$keyword);
    $stmt->execute();
    $result=$stmt->get_result();
    $products=[];
    while($product=$result->fetch_assoc())
    {
        $products[]=$product;
    }
    echo json_encode($products);
    $stmt->close();  $conn->close();return ;
}
if(isset($_GET['quan']))
{
    $keyword="quần";
    $keyword="%".$keyword."%";
    $stmt=$conn->prepare("select * from products where name like ? ");
    $stmt->bind_param("s",$keyword);
    $stmt->execute();
    $result=$stmt->get_result();
    $products=[];
    while($product=$result->fetch_assoc())
    {
        $products[]=$product;
    }
    echo json_encode($products);
    $stmt->close();  $conn->close();return ;
}
if(isset($_GET['aoKhoac']))
{
    $keyword="áo khoác";
    $keyword="%".$keyword."%";
    $stmt=$conn->prepare("select * from products where name like ? ");
    $stmt->bind_param("s",$keyword);
    $stmt->execute();
    $result=$stmt->get_result();
    $products=[];
    while($product=$result->fetch_assoc())
    {
        $products[]=$product;
    }
    echo json_encode($products);
    $stmt->close();  $conn->close();return ;
}
if(isset($_GET['giayDep']))
{
    $keyword="giày dép";
    $keyword="%".$keyword."%";
    $stmt=$conn->prepare("select * from products where name like ? ");
    $stmt->bind_param("s",$keyword);
    $stmt->execute();
    $result=$stmt->get_result();
    $products=[];
    while($product=$result->fetch_assoc())
    {
        $products[]=$product;
    }
    echo json_encode($products);
    $stmt->close(); $conn->close(); return ;
}
if(isset($_GET['phuKien']))
{
    $keyword="phụ kiện";
    $keyword="%".$keyword."%";
    $stmt=$conn->prepare("select * from products where name like ? ");
    $stmt->bind_param("s",$keyword);
    $stmt->execute();
    $result=$stmt->get_result();
    $products=[];
    while($product=$result->fetch_assoc())
    {
        $products[]=$product;
    }
    echo json_encode($products);
    $stmt->close(); $conn->close(); return ;
}
//  end tim kiem theo danh muc
if(isset($_GET['newProduct']))
{
    $sql="select * from products LIMIT 10";
    $result=$conn->query($sql);
    $products=[];
    if($result->num_rows>0)
    {
        while($product=$result->fetch_assoc())
        {
            $products[]=$product;
        }
    }
    echo json_encode($products);
    $conn->close();
    return ;
}
if(isset($_GET['bestPrice']))
{
    $sql="select * from products order by price ASC LIMIT 10 ";
    $result=$conn->query($sql);
    $products=[];
    if($result->num_rows>0)
    {
        while($product=$result->fetch_assoc())
        {
            $products[]=$product;
        }
    }
    echo json_encode($products);
    $conn->close();
    return;
}
if (isset($_GET['id'])) {
    $id = intval($_GET['id']);
    $stmt = $conn->prepare("select * from products where id=?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $result = $stmt->get_result();
    if ($result->num_rows > 0) {
        $product = $result->fetch_assoc();
        echo json_encode($product);
    } else {
        echo json_encode((['error' => "khong tim thay san pham"]));
    }
    $stmt->close();
} else {
    if (isset($_GET['page'])) {
        $n=intval(($_GET['page'])-1)*8;
        $stmt=$conn->prepare("select * from products LIMIT 8 OFFSET ?");
        $stmt->bind_param("i",$n);
        $stmt->execute();
        $result = $stmt->get_result();
        $products = [];
        while ($row = $result->fetch_assoc()) {
            $products[] = $row;
        }
        $stmt->close();
        echo json_encode($products);
    } else {
        $sql = "select * from products";
        $result = $conn->query($sql);
        $products = [];
        while ($row = $result->fetch_assoc()) {
            $products[] = $row;     
        }

        echo json_encode($products);
    }
}
$conn->close();
