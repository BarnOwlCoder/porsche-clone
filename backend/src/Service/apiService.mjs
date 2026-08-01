import mongoose from "mongoose";

class ApiService {
    constructor(model, query) {
        this.model = model;
        this.collection;

        this.query = query;
    }

    find() {
        const { filter = {} } = this.query;
        this.collection = this.model.find(filter);

        return this;
    }

    sort() {
        const { sortBy = "-createdAt" } = this.query;
        this.collection = this.collection.sort(sortBy);

        return this;
    }

    pagination() {
        const { page = 1, limit = 10 } = this.query;
        const skip = (page - 1) * limit;

        this.collection = this.collection.skip(skip);

        return this;
    }

    select(key = "") {
        if (!key.length) return this;

        const { select = "" } = this.query;
        selectField = select.replaceAll(",", " ");

        if (select.length > 0) {
            this.collection = this.collection.select(selectField);
        } else {
            this.collection.select(key);
        }

        return this;
    }

    populate(value) {
        if (!value) return this;

        this.collection = this.collection.populate(value);
        return this;
    }

    async execute() {
        const [data, total] = Promise.all([this.collection.execute(), this.model.countDocuments(this.filters)]);
        const totalPages = Math.ceil(total / this.limit);

        return {
            total,
            count: data.length,
            page: this.query.page,
            limit: this.limit,
            totalPages,
            hasNextPage: this.query.page < totalPages,
            hasPrevPage: this.query.page > 1,
            data,
        };
    }
}

export default ApiService;
