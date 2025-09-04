import SampleRep from "../repository/sampleRepository.js";

class SampleService{
    constructor(SampleRep){
        this.SampleRepo=SampleRep
    }

    async getSampleService(param){
        return await this.SampleRepo.sampleQuery(param)
    }
}

const SampleServ=new SampleService(SampleRep)

export default SampleServ