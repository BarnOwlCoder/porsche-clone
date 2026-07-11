import ApiResponse from "../Utils/ApiResponse.mjs";

class ApiService {
    constructor(model, query) {
        this.model = model;
        this.collection = null;

        this.filter = query.filter || {};
        this.sortBy = query.sort || "-createdAt";
        this.page = Number(query.page) || 1;
        this.limit = Number(query.limit) || 10;
        this.selectFields = query.select || "";
    }

    find(filter = this.filter) {
        this.collection = this.model.find(filter);
        return this;
    }

    sort(sorting = this.sortBy) {
        this.collection = this.collection.sort(sorting);
        return this;
    }

    pagination() {
        const skip = (this.page - 1) * this.limit;
        this.collection = this.collection.skip(skip).limit(this.limit);
        return this;
    }

    select(selectBy = this.selectFields) {
        const selectedField = selectBy.replaceAll(",", " ");
        this.collection = this.collection.select(selectedField);
        return this;
    }

    populate(pop) {
        if (!pop) return this;

        this.collection = this.collection.populate(pop);
        return this;
    }

    lean() {
        this.collection = this.collection.lean();
        return this;
    }
    async execute() {
        const [data, total] = await Promise.all([this.collection.exec(), this.model.countDocuments(this.filter)]);
        return {
            total,
            page: this.page,
            limit: this.limit,
            data: coll,
        };
    }
}

export default ApiService;
