const mongoose = require('mongoose');
const Article = require('./models/Article');
require('dotenv').config();

(async function(){
  try{
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/knowledge-base';
    await mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('✅ MongoDB Connected');

    // If IDs passed as comma-separated argument, publish only those
    const idsArg = process.argv[2];
    if (idsArg) {
      const ids = idsArg.split(',').map(s => s.trim());
      const res = await Article.updateMany({ _id: { $in: ids } }, { $set: { status: 'published' } });
      console.log(`🟢 Published ${res.modifiedCount || res.nModified || res.n || 0} article(s) by ID`);
    } else {
      // Publish all drafts
      const res = await Article.updateMany({ status: 'draft' }, { $set: { status: 'published' } });
      console.log(`🟢 Published ${res.modifiedCount || res.nModified || res.n || 0} draft article(s)`);
    }

    const remainingDrafts = await Article.countDocuments({ status: 'draft' });
    const publishedCount = await Article.countDocuments({ status: 'published' });
    console.log(`📊 Published count: ${publishedCount}`);
    console.log(`📊 Remaining drafts: ${remainingDrafts}`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err){
    console.error('Error:', err.message);
    process.exit(1);
  }
})();