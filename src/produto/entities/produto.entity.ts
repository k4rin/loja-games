import { IsNotEmpty, IsNumber, Min } from "class-validator";
import { Categoria } from "src/categoria/entities/categoria.entity";
import { ManyToOne, Column, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


@Entity({name: "tb_produtos"})
export class Produto{

    @PrimaryGeneratedColumn()
    id: number

    @IsNotEmpty()
    @Column({length:100, nullable: false})
    nome: string

    @IsNotEmpty()
    @Column({length: 1000, nullable: false})
    descricao: string

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    @Column( { type: "decimal", precision: 10, scale: 2, nullable: false})
    preco: number;

    @UpdateDateColumn()
    data: Date

      @ManyToOne(() => Categoria, (categoria) => categoria.produto, {
        onDelete: "CASCADE"
    })
    categoria: Categoria
}