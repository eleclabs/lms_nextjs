import { replaceMongoIdInObject } from "@/lib/convertData";
import { Lesson } from "@/model/lesson.model";
import { Module } from "@/model/module.model";

export async function create(mdouleData) {
    try {
        const courseModule = await Module.create(mdouleData);
        return JSON.parse(JSON.stringify(courseModule));
    } catch (error) {
        throw new Error(error);
    }
}

export async function getModule(moduleId){
    try {
        const courseModule = await Module.findById(moduleId).
        populate({
            path: "lessonIds",
            model: Lesson
        }).lean();
        return replaceMongoIdInObject(courseModule);
    } catch (error) {
        throw new Error(error);
    }
}

export async function getModuleBySlug(moduleSlug) {
    try {
        const courseModule = await Module.findOne({slug: moduleSlug }).lean();
        return replaceMongoIdInObject(courseModule);
    } catch (error) {
        throw new Error(error);
    }
}
