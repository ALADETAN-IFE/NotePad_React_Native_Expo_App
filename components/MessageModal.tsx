import React, { useEffect, useState } from "react";
import { Animated, Modal, Text, TouchableOpacity, View } from "react-native";

interface MessageModalProps {
  message: string;
  visible: boolean;
  type?: string;
  handleDelete?: () => void;
  onClose: () => void;
}

const MessageModal = ({
  message,
  visible,
  type,
  handleDelete,
  onClose,
}: MessageModalProps) => {
  const [modalVisibleAnimated, setModalVisibleAnimated] = useState(visible);
  const [opacity] = useState(() => new Animated.Value(visible ? 1 : 0));

  useEffect(() => {
    let active = true;
    if (visible) {
      Promise.resolve().then(() => {
        if (!active) return;
        setModalVisibleAnimated(true);
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }).start();
      });
    } else {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => {
        if (active) {
          setModalVisibleAnimated(false);
        }
      });
    }
    return () => {
      active = false;
    };
  }, [visible, opacity]);

  return (
    <Modal
      animationType="none"
      transparent={true}
      visible={modalVisibleAnimated}
      onRequestClose={onClose}
    >
      <Animated.View style={{ flex: 1, opacity }}>
        <View className="flex-1 justify-center items-center bg-black/50 px-6">
          <View className="bg-white w-full max-w-sm p-6 rounded-xl shadow-lg">
            {message ? (
              <Text className="text-gray-800 text-base font-medium mb-2">
                {message}
              </Text>
            ) : null}
            {type === "deleteMode" ? (
              <View className="mt-2">
                <Text className="text-gray-700 text-base">
                  Are you sure you want to delete this note?
                </Text>
                <View className="flex-row justify-end gap-3 mt-5">
                  <TouchableOpacity
                    className="bg-gray-200 rounded-lg px-5 py-2.5"
                    onPress={onClose}
                  >
                    <Text className="text-gray-800 font-medium">Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    className="bg-red-500 rounded-lg px-5 py-2.5"
                    onPress={handleDelete}
                  >
                    <Text className="text-white font-medium">Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <View className="flex-row justify-end mt-4">
                <TouchableOpacity
                  className="bg-blue-500 rounded-lg px-5 py-2"
                  onPress={onClose}
                >
                  <Text className="text-white font-medium">OK</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Animated.View>
    </Modal>
  );
//     return (
//     <Modal animationType="fade" transparent={true} visible={visible}>
//       <View className="flex-1 justify-center items-center bg-black/50">
//         <View className="bg-white p-6 rounded-lg shadow-lg">
//           <Text className="text-white">{message}</Text>
//           {type === "deleteMode" ? (
//             <View className="mt-4">
//               <Text>Are you sure you want to delete this note?</Text>
//               <View className="flex-row justify-between mt-4">
//               <TouchableOpacity
//                 className="bg-red-500 rounded-full px-6 py-2 mt-4"
//                 onPress={handleDelete}
//               >
//                 <Text className="text-white">Delete</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 className="bg-yellow-500 rounded-full px-6 py-2 mt-4"
//                 onPress={onClose}
//               >
//                 <Text className="text-yellow-500">Cancel</Text>
//               </TouchableOpacity>
//               </View>
//             </View>
//           ) : null}
//         </View>
//       </View>
//     </Modal>
//   );
};

export default MessageModal;