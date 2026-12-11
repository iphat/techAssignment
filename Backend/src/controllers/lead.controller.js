import leadModel from "../models/lead.model.js";

// Create Lead
export async function createLeadController(req, res) {
    

    try {
        const { name, email, phone, company, source, status } = req.body;

        const lead = await leadModel.create({
            name,
            email,
            phone,
            company,
            source,
            status,
            user: req.user.id

        });

        return res.status(201).json({
            message: "Lead created successfully",
            lead
        });

    } catch (err) {
        return res.status(400).json({
            message: err.message
        });
    }
}


// Get All Leads
export async function getLeadsController(req, res) {
    const userId =  req.user.id

    try {
        const leads = await leadModel.find({
            user: userId
        }).populate("user")

        return res.status(200).json({
            message: "Leads fetched successfully",
            leads
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
}

// Update Lead
export async function updateLeadController(req, res) {

  try{
    const userId = req.user.id
    const leadId = req.params.id;
   const {name, email, phone, company, source, status} = req.body;

   const updatedLead = await leadModel.findOneAndUpdate({
    _id: leadId,
    user: userId
   }, {
    name, email, phone, company, source, status
    },
    { new: true, runValidators: true } 
  )
 
  if(!updatedLead){
     return res.status(404).json({
        message: "Lead not found"
     })
  }
   return res.status(200).json({
        message: "Lead updated successfully",
        lead: updatedLead
    });
  }catch (err) {
        return res.status(400).json({
            message: err.message
        });
    }
}


// Delete Lead
export async function deleteLeadController(req, res) {


    try {
        const userId = req.user.id;
        const leadId = req.params.id;

        const deletedLead = await leadModel.findOneAndDelete({
            _id: leadId,
            user: userId
        });

        if (!deletedLead) {
            return res.status(404).json({
                message: "Lead not found"
            });
        }

        return res.status(200).json({
            message: "Lead deleted successfully",
            lead: deletedLead
        });

    } catch (err) {
        return res.status(400).json({
            message: err.message
        });
    }
}
