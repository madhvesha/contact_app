const cntSchema=require('../Model/contactSchema')

exports.createContact=async(req,res)=>{
    let payload=req.body
    await cntSchema.create(payload)
    console.log("Incoming Request Body:", payload);
    res.status(200).json({success:true,message:"Contact saved Successfully",payload})
}

exports.getContacts = async (req, res) => {
    const contacts = await cntSchema.find({});
    res.status(200).json({
      success: true,
      message: "Contacts fetched successfully",
      data: contacts,
    });
};


exports.getContactById = async (req, res) => {

    const contact = await cntSchema.findOne({_id:req.params.id});
    res.status(200).json({
      message: "Contact fetched successfully",
      data:contact
    });
};

exports.updateContact = async (req, res) => {
    let payload=req.body
    const updatedContact = await cntSchema.updateOne({_id:req.params.id},{$set:payload});
    res.status(200).json({
      message: "Contact updated successfully",
      data: updatedContact,
    });
};

exports.deleteContact = async (req, res) => {
    const deletedContact = await cntSchema.deleteOne({_id:req.params.id});
    res.status(200).json({
      message: "Contact deleted successfully",
      data: deletedContact,
    });
};