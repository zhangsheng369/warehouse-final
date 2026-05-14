const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

let items = [
  {
    model:'A100',
    name:'测试物料',
    category:'电子',
    stock:50,
    min:10
  }
];

let logs = [
  {
    time:new Date().toLocaleString(),
    user:'admin',
    action:'系统启动',
    model:'SYSTEM'
  }
];

app.get('/api/items',(req,res)=>{
  res.json(items);
});

app.post('/api/add',(req,res)=>{

  const item = req.body;

  items.push(item);

  logs.push({
    time:new Date().toLocaleString(),
    user:'admin',
    action:'新增库存',
    model:item.model
  });

  res.json({
    success:true
  });

});

app.get('/api/logs',(req,res)=>{
  res.json(logs);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
  console.log('server running');
});