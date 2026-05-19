const mongoose = require('mongoose');
const User = require('./models/User');

async function checkUsers() {
  await mongoose.connect('mongodb+srv://db_dhanji:saurabh123@cluster0.wjfpnxg.mongodb.net/rakshak?appName=Cluster0 ', { useNewUrlParser: true, useUnifiedTopology: true });
  const users = await User.find({ type: 'staff' });
  console.log(JSON.stringify(users, null, 2));
  process.exit();
}

checkUsers();
