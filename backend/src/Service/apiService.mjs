class ApiService {
    constructor(model, query) {
        this.model = model;
        this.collection = null;
        this.isSingle = false; // <-- Flag to track if we are fetching one item

        this.filter = query.filter || {};
        this.sortBy = query.sort || "-createdAt";
        this.page = Number(query.page) || 1;
        this.limit = Number(query.limit) || 10;
        this.selectFields = query.select || "";
    }

    // Require the ID to be passed in, and use Mongoose's actual findById
    findById(id) {
        this.collection = this.model.findById(id);
        this.isSingle = true;
        return this;
    }

    find() {
        this.collection = this.model.find(this.filter);
        return this;
    }

    sort() {
        if (!this.collection) return this;
        this.collection = this.collection.sort(this.sortBy);
        return this;
    }

    pagination() {
        // Skip pagination if we are only fetching a single document by ID
        if (this.isSingle) return this;

        const skip = (this.page - 1) * this.limit;
        this.collection = this.collection.skip(skip).limit(this.limit);
        return this;
    }

    select() {
        if (!this.selectFields) return this;
        const selectedBy = this.selectFields.replaceAll(",", " ");
        this.collection = this.collection.select(selectedBy);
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
        // If fetching by ID, just execute the query without counting documents
        if (this.isSingle) {
            const data = await this.collection.exec();
            return { data };
        }

        // If fetching a list, execute both the query and the count
        const [data, total] = await Promise.all([this.collection.exec(), this.model.countDocuments(this.filter)]);

        return {
            total,
            page: this.page,
            limit: this.limit,
            data,
        };
    }
}

export default ApiService;
