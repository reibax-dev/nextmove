import { Schema, model } from "mongoose";

const noteSchema = new Schema({
    content: {
        type: String,
        required: [true, "Note must have content."]
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    task: {
        type: Schema.Types.ObjectId,
        ref: "Task",
        required: true
    }
}, { timestamps: true });

const taskSchema = new Schema({
    name: {
        type: String,
        required: [true, "Task must have name."],
        trim: true,
        maxlength: [100, "Name can't have more than 100 characters."]
    },
    description: {
        type: String,
        required: [true, "Task must have description."],
        trim: true,
        maxlength: [250, "Description can't have more than 250 characters."]
    },
    project_id: {
        type: Schema.Types.ObjectId,
        ref: "Project",
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'onHold', 'inProgress', 'underReview', 'completed'],
        default: 'pending'
    },
    completedBy: {
        type: [{
            type: Schema.Types.ObjectId,
            ref: "User",
        }], default: []
    },
    notes: {
        type: [noteSchema],
        default: []
    }
}, { timestamps: true });

const projectSchema = new Schema({
    name: {
        type: String,
        required: [true, "Project must have name."],
        trim: true,
        maxlength: [100, "Name cant have more than 100 characters."]
    },
    client: {
        type: String,
        required: [true, "Project must have client."],
        trim: true,
        maxlength: [100, "Client can't have more than 100 characters."]
    },
    description:{
        type: String,
        required: [true, "Project must have description."],
        trim: true,
        maxlength: [500, "Description can't have more than 500 characters."]
    },
    manager: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    team: {
        type: [{
            type: Schema.Types.ObjectId,
            ref: "User",
        }], default: []
    },
    tasks:{
        type: [taskSchema],
        default:[]
    }
}, { timestamps: true });

export const ProjectModel = model("Project", ProjectSchema);

