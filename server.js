//REQUIREMENTS FOR MONGODB
require("dotenv").config();
const { connectToMongoDB } = require("./db");
//REQUIREMENTS FOR NODE.JS THINGS...........
const express = require("express");//RESTful API framework
const path = require("path");//built in node module build folder paths
const app = express();//initialize express
//link to public files
app.use(express.static("public"));
//auto parse incoming json payloads
app.use(express.json());

//Starts connection
async function startServer() {
    await connectToMongoDB();

    //Creates seed data using legacy JSONs
    const materialSeedData = require("./public/pages-material/materials.json");
    const speakerSeedData = require("./public/pages-speakers/speakers.json");
    const submissionSeedData = require("./public/pages-submissions/submissions.json");
    const cancellationSeedData = require("./public/pages-speakers/cancellations.json");

    //Creates database entries using legacy JSON data if no data is found.
    if (await Material.countDocuments() === 0) {
        await Material.insertMany(materialSeedData);
        console.log(`Imported ${materialSeedData.length} materials`);
    }
    if (await Speaker.countDocuments() === 0) {
        await Speaker.insertMany(speakerSeedData);
        console.log(`Imported ${speakerSeedData.length} speakers`)
    }
    if (await Submission.countDocuments() === 0) {
        await Submission.insertMany(submissionSeedData);
        console.log(`Imported ${submissionSeedData.length} submissions`)
    }
    if (await Cancellation.countDocuments() === 0) {
        await Cancellation.insertMany(cancellationSeedData);
        console.log(`Imported ${cancellationSeedData.length} cancellations`)
    }

    app.listen(process.env.PORT || 3000, function () {
        console.log("SummitPoint server is running");
    });
}

//--------------MongoDB DATABASE SETUP--------------//
const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const registrationSchema = new Schema({
    fullname: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    preferredContact: { type: String, enum: ["email", "phone"], default: "email" },
    organization: { type: String, required: true, trim: true },
    maxAttendeesRequested: { type: Number, required: true, min: 1 },
    organizationIndustry: {
        type: String,
        required: true,
        enum: ["tech", "heal", "fina", "educ", "nonp", "gove", "manu", "reta", "prof", "medi", "ener", "real"]
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    specialRequests: { type: String, trim: true, default: "" }
}, { timestamps: true });

//Speaker schema
const speakerSchema = new Schema({
    id: { type: Number, required: true, unique: true },
    firstname: { type: String, required: true, trim: true },
    lastname: { type: String, default: "", trim: true },
    specialty: { type: String, required: true },
    rate: { type: Number, required: true, min: 0 },
    availableTopics: { type: [String], default: [] }
}, { timestamps: true });

//Submission schema
const submissionSchema = new Schema({
    id: { type: String, required: true, unique: true },
    speaker: { type: String, required: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    status: { type: String, required: true, default: "pending" }
}, { timestamps: true });

//Cancellation schema
const cancellationSchema = new Schema({
    canId: { type: String, required: true, unique: true },
    date: { type: Date, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    speakers: { type: [Number], default: [] },
    price: { type: Number, required: true, min: 0 },
    reason: { type: String, required: true },
    status: { type: String, required: true, default: "pending" }
}, { timestamps: true });

//Material schema
const materialSchema = new Schema({
    id: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    quantity: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: 0 }
}, { timestamps: true });

//checkout schema
const checkoutSchema = new Schema({
    orderId: { type: String, required: true, unique: true },
    userData: {
        firstName: { type: String, required: true },
        lastName: { type: String, required: true },
        email: { type: String, required: true },
        phoneNumber: { type: String, required: true }
    },
    selectedSpeakers: { type: Array, default: [] },
    totalCost: { type: Number, required: true, min: 0 },
    billing: {
        name: { type: String, required: true },
        streetAddr: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String, required: true },
        zip: { type: String, required: true },
        cardNumber: { type: String, required: true },
        expDate: { type: String, required: true },
        cvv: { type: String, required: true }
    }
}, { timestamps: true });

//Finalizes Schemas
const Speaker = model("Speaker", speakerSchema);
const Submission = model("Submission", submissionSchema);
const Cancellation = model("Cancellation", cancellationSchema);
const Material = model("Material", materialSchema);
const Checkout = model("Checkout", checkoutSchema);
const Registration = model("Registration", registrationSchema);
//--------------END DATABASE SETUP--------------//


//PREP THE PATHNAMES TO FIND THINGS -- NO LONGER NEEDED SINCE MONGODB (COMMENTED OUT)....
/* 
const speakersFile = path.join(__dirname, "public", "pages-speakers", "speakers.json");
const submissionsFile = path.join(__dirname, "public", "pages-submissions", "submissions.json");
const cancellationsFile = path.join(__dirname, "public", "pages-speakers", "cancellations.json");
const materialsFile = path.join(__dirname, "public", "pages-material", "materials.json");

//CREATE THE ARRAYS TO HOLD THINGS.......
// Arrays to hold items
let submissions = [];
let speakers = [];
let cancellations = [];
let materials = []; // Added to hold materials

//CHECK IF THINGS EXIST............
//Speakers.json already exists?
if (fs.existsSync(speakersFile)) {
    speakers = JSON.parse(fs.readFileSync(speakersFile, "utf8"));
}
//Submissions.json exists?
if (fs.existsSync(submissionsFile)) {
    submissions = JSON.parse(fs.readFileSync(submissionsFile, "utf8"));
}
//Cancellations.json exists?
if (fs.existsSync(cancellationsFile)) {
    cancellations = JSON.parse(fs.readFileSync(cancellationsFile, "utf8"));
}
//Materials.json exists?
if (fs.existsSync(materialsFile)) {
    materials = JSON.parse(fs.readFileSync(materialsFile, "utf8"));
}
//END CHECKING IF THINGS EXISTS.....
*/

//FINDS NEXT ID IN MONGODB
async function nextSequenceNumber(Model, field, prefix=""){
    const databaseRecords = await Model.find({}, { [field]: 1, _id: 0 }).lean();
    return databaseRecords.reduce(function (max,record){
        const value = String(record[field]);
        const sequence = Number(prefix && value.startsWith(prefix) ? value.slice(prefix.length) : value);
        return Number.isSafeInteger(sequence) ? Math.max(max, sequence) : max;
    }, 0) +1;
}

//-----------START HTTP REQUEST METHODS--------------
// GET FROM MONGODB...........
//  submissions
app.get("/api/submissions", async function (request, response) {
    const submissions = await Submission.find();
    response.json(submissions);
});
//  speakers
app.get("/api/speakers", async function (request, response) {
    const speakers = await Speaker.find();
    response.json(speakers);
});
//  cancellations
app.get("/api/cancellations", async function (request, response) {
    const cancellations = await Cancellation.find();
    response.json(cancellations);
});
//  materials
app.get("/api/materials", async function (request, response) {
    const materials = await Material.find();
    response.json(materials);
});
app.get("/api/checkouts", async function (request, response) {
    const checkouts = await Checkout.find();
    response.json(checkouts);
});
// END GETS..........


//START POSTS.............
//registrations
app.post("/api/registrations", async function (request, response) {
    const newRegistration = await Registration.create({
        fullname: request.body.fullname,
        email: request.body.email,
        phone: request.body.phone,
        preferredContact: request.body.preferredContact,
        organization: request.body.organization,
        maxAttendeesRequested: request.body.maxAttendeesRequested,
        organizationIndustry: request.body.organizationIndustry,
        startDate: request.body.startDate,
        endDate: request.body.endDate,
        specialRequests: request.body.specialRequests
    });
    response.status(201).json({ message: "Registration saved", data: newRegistration });
});

//submissions
app.post("/api/submissions", async function (request, response) {
    const nextNumber = await nextSequenceNumber(Submission,"id", "");
    const newSubmission = await Submission.create({
        id: String(nextNumber).padStart(4, "0"),
        speaker: request.body.speaker,
        title: request.body.title,
        category: request.body.category,
        status: "pending"
    });
    response.status(201).json({ message: "Submission saved", data: newSubmission });
});

//cancellations
app.post("/api/cancellations", async function (request, response) {
    const nextNumber = await nextSequenceNumber(Cancellation, "canId", "CAN-");
    const newCancellation = await Cancellation.create({
        canId: `CAN-${String(nextNumber).padStart(4, "0")}`,
        date: new Date(),
        firstName: request.body.firstName,
        lastName: request.body.lastName,
        email: request.body.email,
        phoneNumber: request.body.phoneNumber,
        speakers: request.body.speakers,
        price: request.body.price,
        reason: request.body.reason,
        status: "pending"
    });
    response.status(201).json({ message: "Cancellation saved", data: newCancellation });
});

// materials
app.post("/api/materials", async function (request, response) {
    const nextNumber = await nextSequenceNumber(Material, "id", "");
    const newMaterial = await Material.create({
        id: nextNumber,
        name: request.body.name,
        category: request.body.category,
        quantity: request.body.quantity,
        price: request.body.price
    });
    response.status(201).json({ message: "Material saved", data: newMaterial });
});
//speakers
app.post("/api/speakers", async function (request, response) {
    const fullName = (request.body.name || "").trim();
    if (!fullName) {
        return response.status(400).json({ message: "Speaker name is required" });
    }
    const parts = fullName.split(" ");
    const newSpeaker = await Speaker.create({
        id: Date.now(),
        firstname: parts[0],
        lastname: parts.slice(1).join(" ") || "",
        specialty: request.body.category || "General",
        rate: 0,
        availableTopics: []
    });
    response.status(201).json({ message: "Speaker saved", data: newSpeaker });
});
//checkout
app.post("/api/checkout", async function (request, response) {
    const nextNumber = await nextSequenceNumber(Checkout, "orderId", "ORD-");
    const newCheckout = await Checkout.create({
        orderId: `ORD-${String(nextNumber).padStart(4, "0")}`,
        userData: request.body.userData,
        selectedSpeakers: request.body.selectedSpeakers,
        totalCost: request.body.totalCost,
        billing: request.body.billing
    });
    response.status(201).json({ message: "Checkout saved", data: newCheckout });
});

// END POSTS..........
//
// PUT................
//submissions
app.put("/api/submissions/:id", async function (request, response) {
    const formattedId = String(request.params.id).padStart(4, "0");
    const item = await Submission.findOneAndUpdate(
        { id: formattedId },
        { status: request.body.status },
        { new: true }
    );
    if (!item) {
        return response.status(404).json({ message: "submission not found" });
    }

    //if approved, check speaker is new and save them to speakers.json
    if (request.body.status === "approved" && item.speaker) {
        const fullName = item.speaker.trim();
        const parts = fullName.split(" ");
        const existingSpeaker = await Speaker.findOne({
            firstname: parts,
            lastname: parts.slice(1).join(" ") || ""
        });

        if (!existingSpeaker) {
            await Speaker.create({
                id: Date.now(),
                firstname: parts,
                lastname: parts.slice(1).join(" ") || "",
                specialty: item.category || "General",
                rate: 0,
                availableTopics: [item.title]
            });
        }
    }
    response.json({ message: "Status updated", data: item });
});
//Cancellations put
app.put("/api/cancellations/:id", async function (request, response) {
    const item = await Cancellation.findOneAndUpdate(
        { canId: request.params.id },
        { status: request.body.status },
        { new: true }
    );
    if (!item) {
        return response.status(404).json({ message: "Cancellation not found" });
    }
    response.json({ message: "Cancellation status updated", data: item });
});
//END PUTS...

//START DELETES
//cancellations
app.delete("/api/cancellations/:id", async function (request, response) {
    const deleted = await Cancellation.findOneAndDelete({ canId: request.params.id });
    if (!deleted) {
        return response.status(404).json({ message: "Cancellation not found" });
    }
    response.json({ message: "Cancellation deleted" });
});
//submissions
app.delete("/api/submissions/:id", async function (request, response) {
    const formattedId = String(request.params.id).padStart(4, "0");
    const deleted = await Submission.findOneAndDelete({ id: formattedId });
    if (!deleted) {
        return response.status(404).json({ message: "Submission not found" });
    }
    response.json({ message: "Submission deleted" });
});
//speakers
app.delete("/api/speakers/:id", async function (request, response) {
    const deleted = await Speaker.findOneAndDelete({ id: Number(request.params.id) });
    if (!deleted) {
        return response.status(404).json({ message: "Speaker not found" });
    }
    response.json({ message: "Speaker deleted" });
});
//Start server
startServer().catch(function(error) {
    console.error("Could not start server:", error);
    process.exit(1);
});