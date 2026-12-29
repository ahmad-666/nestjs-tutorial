import { IsOptional, IsString } from "class-validator";
import { PaginationDTO } from "../../common/pagination/pagination.dto.js";

export class GetArticlesDTO extends PaginationDTO {
    @IsOptional()
    @IsString()
    search?:string
}