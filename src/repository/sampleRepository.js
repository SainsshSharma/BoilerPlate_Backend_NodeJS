import { DB } from "../../DB/DBConnection.js";

class SampleRepository {
    constructor(DB) {
        this.db = DB;
        this.DB_SCHEMA=process.env.DB_SCHEMA || "EventDrivenSchema";
  }

  async sampleQuery(parameter) {
    const query = `
        SELECT * FROM "${this.DB_SCHEMA}"."clientevent" WHERE event_type = $1;
    `;
    return await this.db.runQuery(query,[parameter]);
  }
}

const SampleRep = new SampleRepository(DB);

export default SampleRep;
