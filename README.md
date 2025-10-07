# RN에서 다른 점

- `div`는 `View`이며 기본적으로 `flex-col인 flex container`가 기본 값이다.
- 모든 텍스트는 `Text`에 들어가야 함
- 대부분의 style은 사용이 가능하지만, `border`와 같이 웹에서 사용하던 것들 중 일부는 안되는 것들이 있다. => `border: '1px dashed green'`
- react native에서 flex styling[[🔗Link](https://reactnative.dev/docs/flexbox)]
  RN에서도 웹과 같이 동일하게 flex를 사용할 수 있지만 예외가 있다. flexDirection은 `row -> column`, alignContent는 `stretch -> flex-start`, flexShrink는 `1 -> 0`이 기본값으로 설정되어 있으며 flex 매개변수는 `단일 숫자만 지원`한다.
- 넓이와 높이에 기반하여 만들지 않는다. 만약 넓이, 높이 200은 스크린 사이즈에 따라서 매우 다르게 보이기 때문에 `반응형 디자인`과점에서 수 많은 스크린 사이즈에 따라 동일하게 보여할 필요가 있다. `아이콘 & 아바타`는 width, height를 사용할 수 있지만, `layout에서는 지정값으로 하지 않는다.` 따라서 `flex size`를 주어 해결한다. 즉, `비율`로 layout을 구성한다.
  ```javascript
  // AS-IS
  import { View } from "react-native";

  export default function Index() {
    return (
      <View style={{ backgroundColor: "lightgreen" }}>
        <View
          style={{ height: 200, width: 200, backgroundColor: "tomato" }}
        ></View>
        <View style={{ height: 200, width: 200, backgroundColor: "teal" }}></View>
        <View
          style={{ height: 200, width: 200, backgroundColor: "orange" }}
        ></View>
      </View>
    );
  }

  // TO-BE
  import { View } from "react-native";

  export default function Index() {
    return (
      <View style={{ flex: 1, backgroundColor: "lightgreen" }}>
        <View style={{ flex: 1, backgroundColor: "tomato" }}></View>
        <View style={{ flex: 1, backgroundColor: "teal" }}></View>
        <View style={{ flex: 1, backgroundColor: "orange" }}></View>
      </View>
    );
  }

  ```
  - 웹과 다르게 부모를 넘어가면 scroll을 할 수 있지만, RN에서는 그렇지 않다.
    이 때 `ScrollView`를 사용하면 된다. 이 때 document를 잘 봐야 하며 style을 적용하기 위해선 `contentContainerStyle`을 사용하면 된다. 이를 다 외울 수 없으니 문제가 생길 때 docs를 참고하자.
    