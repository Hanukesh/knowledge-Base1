const mongoose = require('mongoose');
const Article = require('./models/Article');
require('dotenv').config();

(async function(){
  try{
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/knowledge-base';
    await mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('✅ MongoDB Connected');

    const result = await Article.deleteMany({ status: 'published' });
    console.log(`🗑️  Deleted ${result.deletedCount} published article(s)`);

    const remaining = await Article.countDocuments({ status: 'published' });
    console.log(`📊 Remaining published articles: ${remaining}`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err){
    console.error('Error:', err.message);
    process.exit(1);
  }
})();