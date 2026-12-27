import Content from '../../../components/Content';

const contentProps = {
  name: "MySQL",
  color: "#66c",
  mainPath: 'mysql'
}

export const MySQLTopics = [
    {
      chapterTitle: `Basics`,
      topics: [
        {
          topic: `Introduction`,
          path: "introduction",
          get element() { return <Content title={this.topic} {...contentProps} docLists={SQLIntro}/>}
        },
      ]
    }
]
import LayoutPage from "../../../components/Layout";
import { SQLIntro } from "../SQL/Basics/Intro";
/*
import { SQLConstraints } from "../SQL/DDL/Constraints";
import { SQLBinaryDataTypes, SQLBooleanDataTypes, SQLDataTypes, SQLDateAndTimeDataTypes, SQLNumericalDataTypes, SQLSpecializedDataTypes, SQLStringDataTypes } from "../SQL/DDL/DataTypes";
import { SQLCreateDB, SQLDropDB, SQLShowDB, SQLUseDB } from "../SQL/DDL/Database";
import { SQLAlterTable, SQLCreateTable, SQLDropTable, SQLRenameTable, SQLTruncateTable } from "../SQL/DDL/Tables";
import { SQLDelete } from "../SQL/DML/delete";
import { SQLInsert } from "../SQL/DML/insert";
import { SQLUpdate } from "../SQL/DML/update";
import { SQLAggregateFunctions } from "../SQL/DQL/aggregate-functions";
import { SQLAlias } from "../SQL/DQL/alias";
import { SQLGroupBy, SQLHaving } from "../SQL/DQL/group-by";
import { SQLJoins } from "../SQL/DQL/joins";
import { SQLOrderBy } from "../SQL/DQL/order-by";
import { SQLSelect } from "../SQL/DQL/select";
import { SQLBetween, SQLIn, SQLLike, SQLNull, SQLWhere } from "../SQL/DQL/where";
*/
export default () => <LayoutPage topics={MySQLTopics} {...contentProps}/>