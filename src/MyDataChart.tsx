import * as React from 'react';

// Axes
import { IgrAssigningCategoryStyleEventArgs, IgrCategorySeries, IgrCategoryXAxis } from 'igniteui-react-charts';
import { IgrNumericYAxis } from 'igniteui-react-charts';

// Series
import { IgrColumnSeries } from 'igniteui-react-charts';

// Data chart modules
import { IgrDataChart } from 'igniteui-react-charts';
import { IgrDataChartCoreModule } from 'igniteui-react-charts';
import { IgrDataChartCategoryModule } from 'igniteui-react-charts';

IgrDataChartCoreModule.register();
IgrDataChartCategoryModule.register();

export default class MyDataChart extends React.Component {
    public data: any[];

    constructor(props: any) {
        super(props);

        this.data = [
            {"Subject": "国語", "Score": 70 },
            {"Subject": "数学", "Score": 90 },
            {"Subject": "英語", "Score": 83 },
            {"Subject": "社会", "Score": 40 },
            {"Subject": "理科", "Score": 85 },
        ];
    }

    onAssigningCategoryStyle = (s: IgrCategorySeries, e: IgrAssigningCategoryStyleEventArgs) => {
        // 点数が80点以上は緑
        if(e.getItems(e.startIndex, e.endIndex)[0].Score >= 80){
            e.fill = "lightgreen";
            e.stroke = "green";
        }
        // 点数が80点未満50点以上は黄色
        else if(e.getItems(e.startIndex, e.endIndex)[0].Score >= 50){
            e.fill = "lightyellow";
            e.stroke = "yellow";
        }
        // 点数が50点未満は赤
        else {
            e.fill = "pink";
            e.stroke = "red";
        }

    }

    public render() {
      return(
          <div style={{margin: "1em"}}>
            <IgrDataChart
              dataSource={this.data}
              width="300px"
              height="300px">
              {/* Axes */}
              <IgrCategoryXAxis name="xAxis" label="Subject" />
              <IgrNumericYAxis  name="yAxis" minimumValue="0" maximumValue="100" />
              {/* Series */}
              <IgrColumnSeries
                name="series1"
                xAxisName="xAxis"
                yAxisName="yAxis"
                valueMemberPath="Score"
                isCustomCategoryStyleAllowed="true"
                assigningCategoryStyle={this.onAssigningCategoryStyle} />
              </IgrDataChart>
            </div>
        );
    }
}