import {
  IgrDataChart,
  IgrCategoryXAxis,
  IgrNumericYAxis,
  IgrColumnSeries,
  IgrCategorySeries,
  IgrAssigningCategoryStyleEventArgs,
} from "@infragistics/igniteui-react-charts";

const scores = [
  { Subject: "国語", Score: 70 },
  { Subject: "数学", Score: 90 },
  { Subject: "英語", Score: 83 },
  { Subject: "社会", Score: 40 },
  { Subject: "理科", Score: 85 },
];

// 点数に応じて棒の色を変える
const onAssigningCategoryStyle = (_s: IgrCategorySeries, e: IgrAssigningCategoryStyleEventArgs) => {
  const score = e.getItems(e.startIndex, e.endIndex)[0].Score;
  if (score >= 80) {
    e.fill = "lightgreen";
    e.stroke = "green";
  } else if (score >= 50) {
    e.fill = "lightyellow";
    e.stroke = "yellow";
  } else {
    e.fill = "pink";
    e.stroke = "red";
  }
};

export const App = () => {
  return (
    <div style={{ width: 300, margin: "1em" }}>
      <IgrDataChart width="300px" height="300px" dataSource={scores}>
        <IgrCategoryXAxis name="xAxis" label="Subject" />
        <IgrNumericYAxis name="yAxis" minimumValue={0} maximumValue={100} />
        <IgrColumnSeries
          name="series1"
          xAxisName="xAxis"
          yAxisName="yAxis"
          valueMemberPath="Score"
          isCustomCategoryStyleAllowed={true}
          assigningCategoryStyle={onAssigningCategoryStyle}
        />
      </IgrDataChart>
    </div>
  );
};
